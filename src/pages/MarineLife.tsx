import Hero from '../components/Hero'
import data from '../data/marine.json'
// Photo collection. Add or remove photo paths in src/data/marine.json
export default function MarineLife() {
  return (<>
    <section className="bg-deep pb-10 pt-16 text-white"><div className="wrap">
      <Hero title="Marine life" sub="Discover the wonders that live beneath the surface." />
      <section className="wrap py-10">
        <div className="columns-2 gap-3 md:columns-3 md:gap-4">
          {data.photos.map((src, i) => (
            <img key={i} src={src} alt={`Maldives marine life ${i + 1}`} loading="lazy" className="mb-3 w-full rounded-xl md:mb-4" />))}
        </div>
    </section></>)
}
