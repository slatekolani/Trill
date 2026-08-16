import { Head, Link, useForm } from '@inertiajs/react'
import { FormEventHandler, useRef, useState } from 'react'
import AdminLayout from '@/Layouts/AdminLayout'

interface Block {
    id: string
    key: string
    label: string
    value: string | null
    group: string
    type: 'text' | 'image'
}

export default function EditContentBlock({ block }: { block: Block }) {
    const isImage = block.type === 'image'
    const fileRef = useRef<HTMLInputElement>(null)
    const [preview, setPreview] = useState<string | null>(null)

    const { data, setData, post, put, processing, errors } = useForm<{
        _method: string
        label: string
        value: string
        group: string
        image_file: File | null
    }>({
        _method: 'PUT',
        label: block.label,
        value: block.value ?? '',
        group: block.group,
        image_file: null,
    })

    const pickFile = (file: File | null) => {
        setData('image_file', file)
        if (!file) {
            setPreview(null)
            return
        }

        const reader = new FileReader()
        reader.onload = () => setPreview(reader.result as string)
        reader.readAsDataURL(file)
    }

    const submit: FormEventHandler = (e) => {
        e.preventDefault()
        if (isImage) {
            post(`/admin/content-blocks/${block.id}`, { forceFormData: true })
        } else {
            put(`/admin/content-blocks/${block.id}`)
        }
    }

    const previewSrc = preview ?? (data.value || null)

    return (
        <AdminLayout title={`Edit: ${block.label}`}>
            <Head title="Edit Content Block - Admin" />
            <form onSubmit={submit} className="max-w-3xl bg-white rounded-sm shadow-sm p-6 space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Label</label>
                    <input value={data.label} onChange={e => setData('label', e.target.value)} className="w-full border border-gray-300 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500" />
                    {errors.label && <p className="text-red-500 text-xs mt-1">{errors.label}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Group</label>
                    <input value={data.group} onChange={e => setData('group', e.target.value)} className="w-full border border-gray-300 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500" />
                </div>

                {isImage ? (
                    <div className="space-y-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Image</label>
                        {previewSrc && <img src={previewSrc} alt="Preview" className="w-full aspect-video object-cover rounded-sm border border-gray-200" />}
                        <input value={data.value} onChange={e => setData('value', e.target.value)} placeholder="https://..." className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500" />
                        <div onClick={() => fileRef.current?.click()} className="border-2 border-dashed border-gray-300 hover:border-gold-400 rounded-sm p-4 text-center cursor-pointer transition-colors">
                            <p className="text-xs text-gray-500">{data.image_file ? data.image_file.name : 'Click to upload image'}</p>
                            <p className="text-xs text-gray-300 mt-0.5">JPG or PNG, max 4 MB</p>
                        </div>
                        <input ref={fileRef} type="file" accept="image/*" onChange={e => pickFile(e.target.files?.[0] ?? null)} className="hidden" />
                        {errors.image_file && <p className="text-red-500 text-xs mt-1">{errors.image_file}</p>}
                    </div>
                ) : (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Text</label>
                        <textarea rows={8} value={data.value} onChange={e => setData('value', e.target.value)} className="w-full border border-gray-300 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 resize-none" />
                    </div>
                )}

                <div className="flex gap-2">
                    <button disabled={processing} className="bg-navy-600 hover:bg-navy-700 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors">{processing ? 'Saving...' : 'Update Block'}</button>
                    <Link href="/admin/content-blocks" className="px-4 py-2.5 border border-gray-200 rounded-sm text-sm text-gray-500 hover:border-gray-300 transition-colors">Cancel</Link>
                </div>
            </form>
        </AdminLayout>
    )
}
