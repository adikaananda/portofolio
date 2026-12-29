export default function Head({ id, title, text }) {
  return (
    <header className="head" data-head>
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </header>
  )
}
