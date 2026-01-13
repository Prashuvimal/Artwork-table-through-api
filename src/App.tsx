import { useEffect, useState } from 'react'
type Artwork = {
  id: number
  title: string
  place_of_origin: string | null
  artist_display: string | null
  date_start: number | null
  date_end: number | null
}
function App() {
  const [page, setPage] = useState<number>(1)
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    setLoading(true)

    fetch(`https://api.artic.edu/api/v1/artworks?page=${page}`)
      .then(res => res.json())
      .then(json => {
        setArtworks(json.data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [page])

  const toggleSelect = (id: number) => {
    const copy = new Set(selectedIds)
    copy.has(id) ? copy.delete(id) : copy.add(id)
    setSelectedIds(copy)
  }
  const selectAllCurrentPage = () => {
    const copy = new Set(selectedIds)
    artworks.forEach(a => copy.add(a.id))
    setSelectedIds(copy)
  }

  const deselectAllCurrentPage = () => {
    const copy = new Set(selectedIds)
    artworks.forEach(a => copy.delete(a.id))
    setSelectedIds(copy)
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Artwork Table</h2>
      <p>Page: {page}</p>

      <button onClick={selectAllCurrentPage}>Select All</button>
      <button onClick={deselectAllCurrentPage} style={{ marginLeft: '10px' }}>
        Deselect All
      </button>

      {loading && <p>Loading...</p>}

      {!loading && (
        <table
          border={1}
          cellPadding={8}
          style={{ marginTop: '15px', width: '100%' }}
        >
          <thead>
            <tr>
              <th>Select</th>
              <th>Title</th>
              <th>Origin</th>
              <th>Artist</th>
              <th>Start Year</th>
              <th>End Year</th>
            </tr>
          </thead>
          <tbody>
            {artworks.map(art => (
              <tr key={art.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedIds.has(art.id)}
                    onChange={() => toggleSelect(art.id)}
                  />
                </td>
                <td>{art.title}</td>
                <td>{art.place_of_origin ?? '-'}</td>
                <td>{art.artist_display ?? '-'}</td>
                <td>{art.date_start ?? '-'}</td>
                <td>{art.date_end ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div style={{ marginTop: '20px' }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>

        <button style={{ marginLeft: '10px' }} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>

      <p style={{ marginTop: '10px' }}>
        Total Selected Rows: {selectedIds.size}
      </p>
    </div>
  )
}

export default App
