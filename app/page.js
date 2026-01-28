import ideas from '@/data/ideas';

export default function HomePage() {
  return (
    <main>
      <h1>100 Online Business Ideas</h1>
      <p>
        Explore a curated collection of online-first business ideas spanning digital products,
        services, and scalable platforms. Save the complete list as a PDF for quick reference or
        future brainstorming.
      </p>
      <a className="button" href="/api/ideas/pdf" target="_blank" rel="noopener noreferrer">
        Download PDF
      </a>
      <ol>
        {ideas.map((idea, index) => (
          <li key={idea}>
            <strong>{String(index + 1).padStart(2, '0')}.</strong> {idea}
          </li>
        ))}
      </ol>
      <footer>
        Crafted to inspire your next online venture.
      </footer>
    </main>
  );
}
