import { Button } from '@/components/ui/button';
import { checkAuth } from '@/utils/queries/server-auth';
import Header from '@/components/header';
import Footer from "@/components/footer";
import { Dialog, DialogTrigger, DialogContent} from "@/components/ui/dialog";
import { CreateGroupForm } from "@/components/forms/create-group-form";
import { getUserGroups } from '@/utils/queries/get-groups';
import FavouriteButtonWrapper from '@/components/FavouriteButtonWrapper';

export default async function GroupsPage() {
  await checkAuth();
  const groups = await getUserGroups();

  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header />
      
      {/* Test-favorittknapp for en note */}
      <FavouriteButtonWrapper noteId={0} />

      <div className="flex gap-2 mt-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
                Create a new group
              </Button>
          </DialogTrigger>
          <DialogContent>
            <CreateGroupForm />
          </DialogContent>
        </Dialog>
      </div>

      <main className="p-8 max-w-5xl w-full">
        <h2 className="text-3xl font-semibold mb-4">My Groups</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.length > 0 ? (
            groups.map((group) => (
              <div key={group.id} className="bg-card p-6 rounded-lg border shadow-lg text-center">
                <h3 className="text-2xl font-semibold">{group.name}</h3>
                <p className="text-lg my-4">{group.description}</p>
                <Button className="w-full">
                  View group
                </Button>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">You are not a member of any groups yet.</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

