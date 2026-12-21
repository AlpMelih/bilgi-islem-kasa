export default function Tablo({ basliklar, satirlar, bos }) {
  if (!satirlar.length) return <p>{bos}</p>
  return (
    <div className="tablo">
      <table>
        <thead><tr>{basliklar.map((b, i) => <th key={i}>{b}</th>)}</tr></thead>
        <tbody>
          {satirlar.map(([anahtar, ...hucreler]) => (
            <tr key={anahtar}>{hucreler.map((h, i) => <td key={i}>{h}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
