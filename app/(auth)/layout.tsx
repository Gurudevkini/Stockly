import Link from "next/link";
import Image from "next/image";
import {auth} from "@/lib/better-auth/auth";
import {headers} from "next/headers";
import {redirect} from "next/navigation";

const Layout = async ({ children }: { children : React.ReactNode }) => {
    const session = await auth.api.getSession({ headers: await headers() })

    if(session?.user) redirect('/')

    return (
        <main className="auth-layout">
            <section className="auth-left-section scrollbar-hide-default">
                <Link href="/" className="auth-logo">
                    <Image src="/assets/icons/logo.jpg" alt="Stockly logo" width={140} height={32} className='h-8 w-auto' />
                </Link>

                <div className="pb-6 lg:pb-8 flex-1">{children}</div>
            </section>

            <section className="auth-right-section">
                <div className="z-10 relative lg:mt-4 lg:mb-16">
                    <div className="bg-gray-900/50 backdrop-blur-md border border-gray-600/50 p-6 md:p-8 rounded-2xl shadow-xl max-w-2xl">
                        <blockquote className="auth-blockquote mb-6">
                            "Stockly turned my watchlist into a winning list. The alerts are spot-on, and I feel more confident making moves in the market."
                        </blockquote>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 font-bold border border-emerald-500/30">
                                    ER
                                </div>
                                <div>
                                    <cite className="auth-testimonial-author block mb-0.5">Ethan R.</cite>
                                    <p className="max-md:text-xs text-gray-500 m-0">Retail Investor</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Image src="/assets/icons/star.svg" alt="Star" key={star} width={20} height={20} className="w-4 h-4 md:w-5 md:h-5 opacity-90" />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 relative">
                    <Image src="/assets/images/dashboard.jpg" alt="Dashboard Preview" width={1440} height={1150} className="auth-dashboard-preview absolute top-0" />
                </div>
            </section>
        </main>
    )
}
export default Layout
