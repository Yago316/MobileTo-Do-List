import Organize from './assets/svg/undraw_note-list_47ij.svg';
import Priorities from './assets/svg/undraw_tasks_l9ct.svg';
import Motivation from './assets/svg/undraw_ideas_vn7a.svg';
import Goals from './assets/svg/undraw_completed_0sqh.svg';

export default [
    {
        id: '1',
        title: 'Organize seu Dia',
        description: 'Acompanhe suas tarefas diárias e seja mais produtivo.',
        SvgComponent: Organize,
    },
    {
        id: '2',
        title: 'Defina Prioridades',
        description: 'Destaque as tarefas mais importantes para focar no que realmente importa.',
        SvgComponent: Priorities,
    },
    {
        id: '3',
        title: 'Mantenha-se Motivado',
        description: 'Marque as tarefas concluídas e sinta-se realizado todos os dias.',
        SvgComponent: Motivation,
    },
    {
        id: '4',
        title: 'Alcance seus Objetivos',
        description: 'Conquiste mais dividindo grandes metas em passos simples.',
        SvgComponent: Goals,
    },
];

