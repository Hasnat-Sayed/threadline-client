
import { Footer } from "@/components/ui/shared/footer";
import { Navbar } from "@/components/ui/shared/navbar";
import { getMe } from "@/service/getMe";

const PublicGroupLayout = async (
    {
        children
    } : {
        children: React.ReactNode
    }
) => {
    const user = await getMe();
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar user={user}/>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default PublicGroupLayout