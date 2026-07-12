'use client'

import React from 'react'
import axios from 'axios'

/**
 * Page PUBLIQUE (sans authentification) de dépôt de mémoire.
 *
 * Elle n'est pas placée sous /apps ni /dashboard, donc le middleware d'auth
 * ne s'y applique pas. L'URL de l'API backend est dérivée du host courant,
 * comme le fait le client axios de l'application :
 *   front "ispdev.saas.cd" -> API "https://apiispdev.saas.cd/api/apps".
 */

type Option = { id: string; libelle: string }

function getApiBase(): string {
    // Priorité à une URL explicite si elle est fournie (déploiements spécifiques,
    // tests locaux). Sinon, on dérive du host courant comme le reste de l'app :
    // front "ispdev.saas.cd" -> API "https://apiispdev.saas.cd/api/apps".
    const explicit = process.env.NEXT_PUBLIC_BACKEND_BASE_URL
    if (explicit) {
        return `${explicit.replace(/\/$/, '')}/api/apps`
    }
    if (typeof window !== 'undefined' && window.location?.hostname) {
        return `https://api${window.location.hostname}/api/apps`
    }
    return '/api/apps'
}

export default function DepotMemoirePage() {
    const [sections, setSections] = React.useState<Option[]>([])
    const [departments, setDepartments] = React.useState<Option[]>([])

    const [sectionId, setSectionId] = React.useState('')
    const [departmentId, setDepartmentId] = React.useState('')
    const [fullName, setFullName] = React.useState('')
    const [phone, setPhone] = React.useState('')
    const [subject, setSubject] = React.useState('')

    const fileInput = React.useRef<HTMLInputElement>(null)

    const [loadingDepts, setLoadingDepts] = React.useState(false)
    const [submitting, setSubmitting] = React.useState(false)
    const [error, setError] = React.useState('')
    const [done, setDone] = React.useState(false)

    // Charger les sections au montage
    React.useEffect(() => {
        axios
            .get(`${getApiBase()}/isp_stage/public/sections`)
            .then((res) => setSections(res.data || []))
            .catch(() => setError("Impossible de charger les sections. Réessayez plus tard."))
    }, [])

    // Charger les départements quand la section change
    React.useEffect(() => {
        setDepartmentId('')
        setDepartments([])
        if (!sectionId) return
        setLoadingDepts(true)
        axios
            .get(`${getApiBase()}/isp_stage/public/departments?section=${sectionId}`)
            .then((res) => setDepartments(res.data || []))
            .catch(() => setError("Impossible de charger les départements."))
            .finally(() => setLoadingDepts(false))
    }, [sectionId])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        const file = fileInput.current?.files?.[0]
        if (!sectionId || !departmentId || !fullName.trim() || !phone.trim() || !file) {
            setError("Veuillez remplir tous les champs obligatoires et joindre le PDF de votre mémoire.")
            return
        }
        if (file.type !== 'application/pdf') {
            setError("Le fichier joint doit être un PDF.")
            return
        }

        const formData = new FormData()
        formData.append('section_id', sectionId)
        formData.append('department_id', departmentId)
        formData.append('full_name', fullName)
        formData.append('phone', phone)
        formData.append('subject', subject)
        formData.append('file', file)

        setSubmitting(true)
        try {
            await axios.post(`${getApiBase()}/isp_stage/public/memoire-depot`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            })
            setDone(true)
        } catch (err: any) {
            const data = err?.response?.data
            const msg =
                (data && (data.detail || data.message)) ||
                (data && typeof data === 'object' ? Object.values(data).flat().join(' ') : '') ||
                "Une erreur est survenue lors de l'envoi. Veuillez réessayer."
            setError(msg)
        } finally {
            setSubmitting(false)
        }
    }

    if (done) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
                <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600 text-3xl">
                        ✓
                    </div>
                    <h1 className="text-xl font-semibold text-slate-800">Mémoire déposé avec succès</h1>
                    <p className="mt-2 text-sm text-slate-500">
                        Votre mémoire a bien été transmis. Le chef de votre département pourra le consulter.
                    </p>
                    <button
                        onClick={() => {
                            setDone(false)
                            setSectionId('')
                            setDepartmentId('')
                            setFullName('')
                            setPhone('')
                            setSubject('')
                            if (fileInput.current) fileInput.current.value = ''
                        }}
                        className="mt-6 inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                    >
                        Déposer un autre mémoire
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50 py-10 px-4">
            <div className="mx-auto w-full max-w-xl">
                <div className="mb-6 text-center">
                    <h1 className="text-2xl font-bold text-slate-800">Dépôt de mémoire</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Renseignez vos informations, choisissez votre section et votre département,
                        puis joignez le PDF de votre mémoire.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-5"
                >
                    {error && (
                        <div className="rounded-lg bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <Field label="Section" required>
                        <select
                            value={sectionId}
                            onChange={(e) => setSectionId(e.target.value)}
                            className={selectClass}
                            required
                        >
                            <option value="">— Choisir une section —</option>
                            {sections.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.libelle}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <Field label="Département" required>
                        <select
                            value={departmentId}
                            onChange={(e) => setDepartmentId(e.target.value)}
                            className={selectClass}
                            disabled={!sectionId || loadingDepts}
                            required
                        >
                            <option value="">
                                {loadingDepts
                                    ? 'Chargement…'
                                    : !sectionId
                                    ? "Choisissez d'abord une section"
                                    : '— Choisir un département —'}
                            </option>
                            {departments.map((d) => (
                                <option key={d.id} value={d.id}>
                                    {d.libelle}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <Field label="Nom complet" required>
                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Ex. Jean KABILA MUKENDI"
                            className={inputClass}
                            required
                        />
                    </Field>

                    <Field label="Numéro de téléphone" required>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Ex. +243 900 000 000"
                            className={inputClass}
                            required
                        />
                    </Field>

                    <Field label="Sujet du mémoire (facultatif)">
                        <input
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            placeholder="Intitulé de votre mémoire"
                            className={inputClass}
                        />
                    </Field>

                    <Field label="Fichier du mémoire (PDF)" required>
                        <input
                            ref={fileInput}
                            type="file"
                            accept="application/pdf"
                            className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-primary/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary hover:file:bg-primary/20"
                            required
                        />
                    </Field>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
                    >
                        {submitting ? 'Envoi en cours…' : 'Déposer mon mémoire'}
                    </button>
                </form>
            </div>
        </div>
    )
}

const inputClass =
    'w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-primary focus:ring-1 focus:ring-primary'
const selectClass = inputClass + ' bg-white disabled:bg-slate-50 disabled:text-slate-400'

function Field({
    label,
    required,
    children,
}: {
    label: string
    required?: boolean
    children: React.ReactNode
}) {
    return (
        <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
                {label} {required && <span className="text-red-500">*</span>}
            </span>
            {children}
        </label>
    )
}
