import { Link } from 'react-router-dom'
import data from '../data/marine.json'
import SectionTitle from './SectionTitle'
// Home teaser: first 4 photos from src/data/marine.json
export default function MarinePreview() {
  return (<section className="wrap pb-16">
    <SectionTitle title="Marine life" sub="A look at what lives beneath the surface." />
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {data.photos.slice(0, 4).map((src, i) => (
        <Link key={i} to="/marine-life" className="group block overflow-hidden rounded-2xl bg-navy">
          <img src={src} alt={`Maldives marine life ${i + 1}`} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
        </Link>))}
    </div>
    <Link to="/marine-life" className="mt-6 inline-block font-display font-bold text-ocean">SEE ALL PHOTOS →</Link>
  </section>)
}
