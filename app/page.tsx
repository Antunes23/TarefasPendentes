'use client'; // ATUALIZAÇÃO: Torna este um Client Component
import React, { useState } from 'react'; // ATUALIZAÇÃO: Importa o useState

// Esta é a nova página para o formulário de tarefas.
// O PageWrapper vai envolvê-la automaticamente.
export default function TarefasPage() {
  // ATUALIZAÇÃO: Cria um estado para controlar o valor do campo de prazo
  const [prazo, setPrazo] = useState('');

  // ATUALIZAÇÃO: Função para lidar com a máscara de data (DD/MM/AAAA)
  const handlePrazoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Remove tudo que não for dígito
    value = value.replace(/[^\d]/g, '');

    // Adiciona a primeira barra (DD/)
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }

    // Adiciona a segunda barra (DD/MM/)
    if (value.length > 5) {
      value = `${value.slice(0, 5)}/${value.slice(5)}`;
    }

    // Limita o tamanho total para 10 caracteres (DD/MM/AAAA)
    if (value.length > 10) {
      value = value.slice(0, 10);
    }

    setPrazo(value);
  };

  return (
    <div className="task-form-container">
      {/* Grupo do Nome da Tarefa */}
      <div className="form-group">
        <label htmlFor="task-name">Nome da Tarefa</label>
        {/* ATUALIZAÇÃO: Trocado de <select> para <input> */}
        <input
          type="text"
          id="task-name"
          className="form-input"
          placeholder="Ex: Monitoramento de ferrugem"
        />
      </div>

      {/* Grupo Associar ao Talhão (Igual) */}
      <div className="form-group">
        <label htmlFor="task-field">Associar ao Talhão</label>
        <input
          type="text"
          id="task-field"
          className="form-input"
          placeholder="Ex: Talhão A-02"
        />
      </div>

      {/* Grupo Prazo / Condição */}
      <div className="form-group">
        {/* ATUALIZAÇÃO: Label simplificada */}
        <label htmlFor="task-deadline">Prazo</label>
        {/* ATUALIZAÇÃO: Trocado de <select> para <input> com máscara */}
        <input
          type="text"
          id="task-deadline"
          className="form-input"
          placeholder="DD/MM/AAAA"
          value={prazo} // Controlado pelo estado
          onChange={handlePrazoChange} // Função de máscara
          maxLength={10} // Limite máximo do input
        />
        {/* ATUALIZAÇÃO: Dica atualizada */}
        <span className="form-hint">Digite a data do prazo</span>
      </div>

      {/* Grupo Descrição (Igual) */}
      <div className="form-group">
        <label htmlFor="task-description">Descrição (Opcional)</label>
        <textarea
          id="task-description"
          className="form-textarea"
          rows={4}
          placeholder="Digite os detalhes da tarefa aqui..."
        ></textarea>
      </div>

      {/* Botões de Ação (Igual) */}
      <div className="form-actions">
        <button className="btn-primary">Salvar Tarefa</button>
        <button className="btn-secondary">Cancelar</button>
      </div>
    </div>
  );
}