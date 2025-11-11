// app/PageWrapper.tsx
'use client'; // Essencial para usar o hook

import Link from 'next/link';
// ATUALIZAÇÃO: Voltando para o 'next/navigation', que é o CORRETO para o App Router
import { usePathname } from 'next/navigation';
import React from 'react';

export default function PageWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  // ATUALIZAÇÃO: Voltando para 'usePathname()', que é o CORRETO
  const pathname = usePathname(); // Pega a rota atual (ex: "/" ou "/previsao")

  // --- Lógica para o conteúdo dinâmico ---

  // 1. Define o título do Header
  let headerTitle = 'Tarefas Pendentes'; // Padrão
  if (pathname === '/previsao') {
    headerTitle = 'Previsão Climática';
  } else if (pathname === '/tarefas') {
    headerTitle = 'Adicionar Nova Tarefa';
  }

  // 2. Define se a barra de busca deve aparecer
  // ATUALIZAÇÃO: Esconde a busca na página de tarefas também
  const showSearch = pathname !== '/previsao' && pathname !== '/tarefas';

  // ----------------------------------------

  return (
    <>
      {/* ===== SIDEBAR ===== */}
      <aside className="sidebar">
        <div className="logo">
          <h2>Sement IA</h2>
          <p>Agricultura inteligente</p>
        </div>
        <nav>
          {/* A classe 'painel' (ativa) agora é condicional
            baseada no 'pathname' ser igual a "/"
          */}
          <Link
            href="/"
            className={`nav-link ${pathname === '/' ? 'painel' : ''}`}
          >
            <i className="fas fa-table-cells-large"></i>
            <span>Painel de Controle</span>
          </Link>

          <Link href="#" className="nav-link">
            <i className="fas fa-seedling"></i>
            <span>Minhas Plantações</span>
          </Link>

          {/* Link de Tarefas agora aponta para /tarefas
             e fica ativo quando a rota bate
          */}
          <Link
            href="/tarefas"
            className={"nav-link tarefas"}
          >
            <i className="fas fa-clipboard-list"></i>
            <span>Tarefas Pendentes</span>
          </Link>

          <Link href="#" className="nav-link">
            <i className="fas fa-history"></i>
            <span>Atividades Recentes</span>
          </Link>
          <Link href="#" className="nav-link">
            <i className="fas fa-box"></i>
            <span>Materiais</span>
          </Link>

          {/* A classe 'active' agora é condicional
            baseada no 'pathname' ser igual a "/previsao"
          */}
          <Link
            href="/previsao"
            className={`nav-link ${
              pathname === '/previsao' ? 'active' : ''
            }`}
          >
            <i className="fas fa-cloud-sun"></i>
            <span>Previsão Climática</span>
          </Link>
        </nav>
      </aside>

      {/* ===== CONTEÚDO PRINCIPAL ===== */}
      <main className="main-content">
        <header className="header">
          {/* Título dinâmico */}
          <h1>{headerTitle}</h1>

          <div className="header-right">
            {/* Barra de busca condicional */}
            {showSearch && (
              <div className="search-box">
                <i className="fas fa-search search-icon"></i>
                <input type="text" placeholder="Buscar..." />
              </div>
            )}

            <div className="profile-icon">
              <i className="fas fa-user"></i>
            </div>
          </div>
        </header>

        {/* O conteúdo da página (page.tsx, previsao/page.tsx ou tarefas/page.tsx)
            será renderizado aqui */}
        {children}
      </main>
    </>
  );
}