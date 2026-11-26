export const slides = [
  {
    id: 'cachorros',
    title: 'Cachorros',
    label: 'CACHORROS',
    image: '/images/cachorros.jpg',
    alt: 'Cachorros da raça husky descansando ao ar livre',
    curiosity:
      'Companheiros do ser humano há mais de 10 mil anos, os cachorros reconhecem expressões faciais e criam laços profundos com apenas uma olhada.',
  },
  {
    id: 'urso',
    title: 'Urso',
    label: 'URSO',
    image: '/images/urso.jpg',
    alt: 'Urso pardo caminhando em seu habitat natural',
    curiosity:
      'Apesar do porte imponente, muitos ursos são nadadores excelentes e possuem um olfato até cem vezes mais apurado que o humano.',
  },
  {
    id: 'panda-gigante',
    title: 'Panda-gigante',
    label: 'PANDA-GIGANTE',
    image: '/images/panda-gigante.jpg',
    alt: 'Panda-gigante alimentando-se de bambu',
    curiosity:
      'Calmo, curioso e inconfundível, uma das espécies mais raras do mundo, encontrada apenas nas florestas de bambu da China.',
  },
  {
    id: 'leao',
    title: 'Leão',
    label: 'LEÃO',
    image: '/images/leao.jpg',
    alt: 'Leão descansando na savana',
    curiosity:
      'Diferente da maioria dos felinos, os leões vivem em grupos chamados alcateias, onde os adultos compartilham a proteção e o cuidado dos filhotes.',
  },
  {
    id: 'girafas',
    title: 'Girafas',
    label: 'GIRAFAS',
    image: '/images/girafas.jpg',
    alt: 'Girafa em pé na savana com o céu azul ao fundo',
    curiosity:
      'Animal terrestre mais alto do planeta, a girafa pode passar de cinco metros de altura e carrega sete vértebras no pescoço — a mesma quantidade dos humanos.',
  },
]

export const formatPosition = (index) => String(index + 1).padStart(2, '0')
