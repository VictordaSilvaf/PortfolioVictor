import Menu from '@/components/default/menu';
import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import Banner from './Banner';
import Details from './Details';
import Motivations from './Motivations';
import Projects from './Projects';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>

            <div className="h-screen overflow-y-auto scroll-smooth snap-y snap-mandatory bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a]">
                <section className="flex items-center justify-center">
                    <Menu />
                </section>

                <section className="snap-start h-screen flex items-center justify-center relative">
                    <Banner />
                </section>

                <section id='#section2' className="snap-start h-screen flex items-center justify-center">
                    <Motivations />
                </section>

                <section className="snap-start h-screen flex items-center justify-center">
                    <Details />
                </section>

                <section className="snap-start h-screen flex items-center justify-center">
                    <Projects />
                </section>
            </div>
        </>
    );
}
