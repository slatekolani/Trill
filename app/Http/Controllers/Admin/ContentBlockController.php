<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContentBlock;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ContentBlockController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/ContentBlocks/Index', [
            'blocks' => ContentBlock::orderBy('group')->orderBy('label')->get()->map(fn ($block) => [
                'id'    => $block->uuid,
                'key'   => $block->key,
                'label' => $block->label,
                'value' => $block->value,
                'group' => $block->group,
                'type'  => $block->type,
            ]),
        ]);
    }

    public function edit(ContentBlock $contentBlock)
    {
        return Inertia::render('Admin/ContentBlocks/Edit', [
            'block' => [
                'id'    => $contentBlock->uuid,
                'key'   => $contentBlock->key,
                'label' => $contentBlock->label,
                'value' => $contentBlock->value,
                'group' => $contentBlock->group,
                'type'  => $contentBlock->type,
            ],
        ]);
    }

    public function update(Request $request, ContentBlock $contentBlock)
    {
        $isImage = $contentBlock->type === 'image';

        $rules = [
            'label' => ['required', 'string', 'max:255'],
            'group' => ['required', 'string', 'max:255'],
            'value' => $isImage ? ['nullable', 'string', 'max:1000'] : ['nullable', 'string'],
        ];

        if ($isImage) {
            $rules['image_file'] = ['nullable', 'image', 'max:4096'];
        }

        $validated = $request->validate($rules);

        if ($isImage) {
            $validated['value'] = $this->resolveImage($request, $contentBlock->value);
            if ($request->hasFile('image_file')) {
                $this->deleteStoredImage($contentBlock->value);
            }
            unset($validated['image_file']);
        }

        $contentBlock->update($validated);

        return redirect()->route('admin.content-blocks.index')->with('success', 'Content block updated.');
    }

    private function resolveImage(Request $request, ?string $existing = null): ?string
    {
        if ($request->hasFile('image_file')) {
            return $this->storePublicUpload($request, 'image_file', 'content-blocks');
        }

        $url = trim($request->input('value', ''));
        return $url !== '' ? $url : $existing;
    }

    private function deleteStoredImage(?string $url): void
    {
        if (! $url) {
            return;
        }

        if (str_starts_with($url, '/uploads/')) {
            $path = public_path(ltrim($url, '/'));
            if (is_file($path)) {
                unlink($path);
            }
        }

        if (str_starts_with($url, '/storage/')) {
            $path = storage_path('app/public/' . Str::after($url, '/storage/'));
            if (is_file($path)) {
                unlink($path);
            }
        }
    }

    private function storePublicUpload(Request $request, string $field, string $folder): string
    {
        $file = $request->file($field);
        $directory = public_path('uploads/' . $folder);

        if (! is_dir($directory)) {
            mkdir($directory, 0755, true);
        }

        $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
        $file->move($directory, $filename);

        return '/uploads/' . $folder . '/' . $filename;
    }
}
