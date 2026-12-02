import prismadb from "@/lib/prismadb";
import { auth } from '@clerk/nextjs/server';
import { redirect } from "next/navigation";
import SettingsForm from "./components/settings-form";

interface SettingsPageProps {
  params: Promise<{
    storeid: string;
  }>
}

const SettingsPage: React.FC<SettingsPageProps> = async props => {
  const params = await props.params;

  const {userId} = await auth();

  if(!userId){
    redirect("/sign-in")
  }

  const store = await prismadb.store.findFirst({
    where: {
      id: params.storeid,
      userId
    }
  })

  if(!store){
    redirect("/")
  }

  return (
    <div className="flex-col">
      <div className="flex-1 p-8 pt-6 space-y-4">
        <SettingsForm initialData={store}/>
      </div>
    </div>
  )
}

export default SettingsPage

