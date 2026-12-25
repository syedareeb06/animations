import sample3 from '../../assets/sample-3.jpeg';
import sample4 from '../../assets/sample-4.jpeg';
import sample5 from '../../assets/sample-5.jpeg';
import sample6 from '../../assets/sample-6.jpeg';
import Image from "next/image";

const teams = [
  {
    name: "Michael Scott",
    title: "Co-Founder, Chief Architect",
    image: sample3
  },
  {
    name: "Chandler Rigs",
    title: "Co-Founder, Architect",
    image: sample4
  },
  {
    name: "Isabella Rodriguez",
    title: "Architect",
    image: sample5
  },
  {
    name: "Ava Wilson",
    title: "3D Artist",
    image: sample6
  }
];

export default function TeamSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <header className="max-w-2xl space-y-2">
          <h3 className="font-heading text-4xl md:text-5xl">Our team</h3>
          <p className="text-muted-foreground text-balance md:text-lg">
            We craft solutions that amplify key characteristics, achieving a harmonious balance of
            function and intent. Through careful analysis and collaborative engagement, our spaces
            transcend the conventional.
          </p>
        </header>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teams.map((member, i) => (
            <div key={i} className="bg-card rounded-lg border">
              <div className="relative h-64 w-full overflow-hidden rounded-t-lg">
                <Image
                  src={member.image}
                  alt={`picture of ${member.name}`}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-lg"
                />
              </div>
              <div className="space-y-1 p-4">
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-muted-foreground text-sm">{member.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
