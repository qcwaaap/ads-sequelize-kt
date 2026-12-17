import Link from 'next/link';
import { allAds, adsByEmail, cheapAds } from '../queries';

export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }) {
  const { email, cheap } = await searchParams;
  let ads;
  if (typeof email === 'string') ads = await adsByEmail(email);
  else if (cheap) ads = await cheapAds();
  else ads = await allAds();

  return (
    <main>
      <header>◉ Вторые руки</header>
      <h1>Фотобарахолка</h1>
      <nav>
        <Link href="/" aria-current={!email && !cheap}>Все объявления</Link>
        <Link href="/?cheap=1" aria-current={!!cheap}>Дешевле 5000 ₽</Link>
      </nav>
      {email && <p>Объявления автора {email}</p>}
      {!ads.length && <p>Объявлений пока нет.</p>}
      {ads.map(ad => (
        <article key={ad.id}>
          <div>
            <h2>{ad.title}</h2>
            <Link href={{ pathname: '/', query: { email: ad.User.email } }}>{ad.User.name}</Link>
          </div>
          <strong>{Number(ad.price).toLocaleString('ru-RU')} ₽</strong>
        </article>
      ))}
    </main>
  );
}
