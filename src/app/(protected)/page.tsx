import Link from "next/link";
import { Button } from '@/components/ui/button';
import { checkAuth } from '@/utils/auth'
import Header from '@/components/header';
import Footer from "@/components/footer";



export default async function PrivatePage() {
  const { profileData } = await checkAuth();
  //const supabase = createClient();



  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header />
      {profileData.admin && (
            <Link href="/classes">
              <Button variant="outline">
                Create a new class
              </Button>
            </Link>
          )}
      <main className="p-8 max-w-5xl w-full">
        <section className="bg-card p-6 rounded-lg border shadow-lg mb-6">
          <h2 className="text-2xl font-semibold">Favoritter</h2>
          <p>Se dine favorittnotater her.</p>
        </section>

        <h2 className="text-3xl font-semibold mb-4">Velkommen til NoteNinja</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Matte 4D", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
            { title: "Fysikk", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
            { title: "ITGK", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
          ].map((subject, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg border shadow-lg text-center"
            >
              <h3 className="text-2xl font-semibold">{subject.title}</h3>
              <p className="text-lg my-4">{subject.description}</p>
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg text-lg font-semibold cursor-pointer hover:bg-primary/90">
                Se notater
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <button className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg text-lg font-semibold border shadow-md hover:bg-secondary/90 hover:shadow-lg">
            Vis alle fag
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}


