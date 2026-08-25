import Link from "next/link";
import Image from "next/image";
import {auth} from "@/lib/better-auth/auth";
import {headers} from "next/headers";
import {redirect} from "next/navigation";

const Layout = async ({ children }: { children : React.ReactNode }) => {
    const session = await auth.api.getSession({ headers: await headers() })

    if(session?.user) redirect('/')

    return (
        <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 relative overflow-hidden">
            <section className="w-full max-w-md px-6 py-8 flex flex-col scrollbar-hide-default">
                <Link href="/" className="mb-8">
                    <Image src="/assets/icons/logo.jpg" alt="Stockly logo" width={140} height={32} className='h-8 w-auto' />
                </Link>

                <div className="pb-6 lg:pb-8 flex-1 w-full">{children}</div>
            </section>
        </main>
    )
}
export default Layout
