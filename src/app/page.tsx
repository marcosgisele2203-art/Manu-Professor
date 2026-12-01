import Script from "next/script";

export const dynamic = "force-dynamic";

export default function Inicio() {
  return (
    <>
      <a className="pular-conteudo" href="#view">Ir para o conteúdo</a>
      <div className="app">
        <aside className="rail" aria-label="Navegação">
          <a className="brand" href="#perfil" title="Meu perfil"><div className="brand-mark" id="brandFoto"><img src="/manu/manu-boas-vindas.webp" alt="" /></div><div style={{ minWidth: 0 }}><b id="brandNome">Manu</b><span className="small muted" id="brandSub">Professor</span></div></a>
          <nav className="nav" id="nav"></nav>
          <div className="rail-foot">
            <div className="uso-ia small" id="usoIA" hidden></div>
            <a className="btn sm ghost" id="adminLink" href="/admin" hidden>Administração</a>
            <a className="small who-link" id="who" href="#perfil" title="Meu perfil: escolas e disciplinas">Meu perfil</a>
            <form action="/api/auth/sair" method="post"><button className="btn sm ghost" type="submit">Sair</button></form>
          </div>
        </aside>
        <div className="main">
          <header className="top">
            <div className="top-left"><span className="small muted" id="topoTitulo">Manu Professor</span></div>
            <div className="toolbar"><span className="small muted" id="syncState"></span><a className="btn sm ghost so-celular" id="adminCelular" href="/admin" hidden>Administração</a><a className="btn sm ghost so-celular" href="#perfil">Perfil</a><form className="so-celular" action="/api/auth/sair" method="post"><button className="btn sm ghost" type="submit">Sair</button></form></div>
          </header>
          <main className="content" id="view" tabIndex={-1} aria-live="polite"></main>
        </div>
      </div>
      <dialog id="dlg">
        <div className="toast" id="toastDlg" aria-hidden="true" hidden></div>
        <div className="so-leitor" id="toastDlgStatus" role="status" aria-atomic="true"></div>
      </dialog>
      <div className="toast" id="toast" aria-hidden="true" hidden></div>
      <div className="so-leitor" id="toastStatus" role="status" aria-atomic="true"></div>
      <Script src="/app.js" strategy="afterInteractive" />
    </>
  );
}
