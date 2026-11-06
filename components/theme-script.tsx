export function ThemeScript() {
  const code = `try { if (localStorage.getItem('zain-theme-blue') === 'dark') document.documentElement.classList.add('dark'); } catch (_) {}`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
