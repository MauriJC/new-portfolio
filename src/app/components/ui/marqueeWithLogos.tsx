import {
  ReactLogo,
  ReactNativeLogo,
  TailwindLogo,
  NextjsLogo,
  JSLogo,
  TSLogo,
  NodeLogo,
  PostgreSQLLogo,
  MySQLLogo,
  PrismaLogo,
  DjangoLogo,
  GitLogo,
  ExpressLogo,
  NestLogo,
  JestLogo,
  ClaudeLogo,
  CursorLogo,
} from './logos';

interface Technology {
  name: string;
  Logo: React.FC<React.SVGProps<SVGSVGElement>>;
}

// Array de tecnologías
const technologies: Technology[] = [
  { name: 'React', Logo: ReactLogo },
  { name: 'React Native', Logo: ReactNativeLogo },
  { name: 'TailwindCSS', Logo: TailwindLogo },
  { name: 'Next.js', Logo: NextjsLogo },
  { name: 'JavaScript', Logo: JSLogo },
  { name: 'TypeScript', Logo: TSLogo },
  { name: 'Node.js', Logo: NodeLogo },
  { name: 'PostgreSQL', Logo: PostgreSQLLogo },
  { name: 'MySQL', Logo: MySQLLogo },
  { name: 'Prisma', Logo: PrismaLogo },
  { name: 'Django', Logo: DjangoLogo },
  { name: 'Git', Logo: GitLogo },
  { name: 'Express', Logo: ExpressLogo },
  { name: 'Nest', Logo: NestLogo },
  { name: 'Jest', Logo: JestLogo },
  { name: 'Claude', Logo: ClaudeLogo },
  { name: 'Cursor', Logo: CursorLogo },
];

const MarqueeWithLogos: React.FC = () => {
  return (
    <div className="marquee relative z-30 w-full py-8">
      <h2 className="mb-6 text-center text-2xl font-bold">Technologies I use</h2>
      <div
        className="marquee-track"
        style={{ '--num-items': technologies.length } as React.CSSProperties}
      >
        {[0, 1].map((copy) =>
          technologies.map((tech) => (
            <div
              key={`${copy}-${tech.name}`}
              className="marquee-item flex flex-col gap-4"
              aria-hidden={copy === 1 || undefined}
            >
              <p className="text-xs font-bold lg:text-base">{tech.name}</p>
              <tech.Logo />
            </div>
          )),
        )}
      </div>
    </div>
  );
};

export default MarqueeWithLogos;
