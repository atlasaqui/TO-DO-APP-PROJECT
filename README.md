# 📝 Minha Todo App — React + Vite

Aplicação de lista de tarefas desenvolvida como atividade prática de React.

## Funcionalidades

- Adicionar tarefas (botão ou tecla Enter)
- Remover tarefas individualmente
- Marcar/desmarcar tarefas como concluídas
- Contador de progresso
- Interface responsiva

## Tecnologias

- React 18
- Vite
- CSS puro (sem framework)

## Como rodar

```bash
npm install
npm run dev
```

## Conceitos aplicados

- `useState` para gerenciar o array de tarefas e o campo de input
- Componentização: `TodoItem` é um componente separado que recebe props
- Imutabilidade: ao atualizar o estado, sempre criamos um novo array com `filter` ou `map`
- Eventos: `onClick`, `onChange`, `onKeyDown`
- Renderização condicional e listagem com `.map()`