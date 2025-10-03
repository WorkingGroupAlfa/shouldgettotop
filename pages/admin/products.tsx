import { useEffect, useState } from 'react'
import AdminProductEditor from '../../components/AdminProductEditor'

export default function AdminProducts(){
  const [items, setItems] = useState<any[]>([])
  const [editing, setEditing] = useState<any | null>(null)

  async function fetchList(){
    const r = await fetch('/api/products')
    const data = await r.json()
    setItems(data)
  }

  useEffect(()=>{ fetchList() }, [])

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-semibold">Admin — Products</h1>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map(it => (
          <div key={it.id} className="p-4 bg-white rounded shadow">
            <div className="font-semibold">{it.title}</div>
            <div className="text-sm text-zinc-500">{it.brand}</div>
            <div className="mt-2 flex gap-2">
              <button onClick={() => setEditing(it)} className="px-3 py-1 bg-blue-700 text-white rounded">Edit</button>
              <button onClick={async ()=>{ await fetch('/api/products/'+it.id,{method:'DELETE'}); fetchList() }} className="px-3 py-1 bg-rose-600 text-white rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {editing && <div className="mt-6 bg-white p-4 rounded shadow">
        <h3>Edit</h3>
        <AdminProductEditor initial={editing} />
        <button onClick={()=>setEditing(null)} className="mt-2 px-3 py-1 bg-zinc-200 rounded">Close</button>
      </div>}
    </div>
  )
}
