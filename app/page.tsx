import Header from "./components/Header";
import RaffleDisplay from "./components/RaffleDisplay";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div
        className="fixed inset-0 bg-white dark:bg-gray-900 
        bg-[url('https://flowbite.s3.amazonaws.com/docs/jumbotron/hero-pattern.svg')] 
        dark:bg-[url('https://flowbite.s3.amazonaws.com/docs/jumbotron/hero-pattern-dark.svg')] 
        bg-cover bg-no-repeat"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-transparent dark:from-blue-900"></div>
      </div>

      <div className="relative z-10">
        <Header />
        <section className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
            My Raffle DApp
          </h1>
          <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 lg:px-48 dark:text-gray-200">
            Enter the raffle with ETH for a chance to win the prize pool—winners
            are picked automatically and announced on the blockchain!
          </p>
          <span className="inline-flex justify-between items-center py-10 px-10 mb-10 text-sm text-blue-700 bg-blue-100 rounded-full dark:bg-blue-900 dark:text-blue-300">
            <span className="text-sm font-medium">
              <RaffleDisplay />
            </span>
          </span>
        </section>
      </div>
    </main>
  );
}
