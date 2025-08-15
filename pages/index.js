import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>Mulanex V2 Demo</title>
      </Head>
      <main>
        <h1>Welcome to Mulanex V2</h1>
        <ul>
          <li><Link href="/missions">Missions</Link></li>
          <li><Link href="/passports">Passports</Link></li>
          <li><Link href="/settings">Settings</Link></li>
          <li><Link href="/iou">IOU Generator</Link></li>
        </ul>
      </main>
    </>
  );
}