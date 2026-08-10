import Image from 'next/image'
import { Footer } from '@/components/footer'
import { Container } from '@/components/container'

export function LegalLayout({ title, effectiveDate, children }) {
  return (
    <div className="overflow-hidden">
      <div className="bg-lightBlueCustom">
        <Container className="pt-6">
          <a href="/" className="flex items-center text-lg font-bold sm:text-2xl">
            <Image
              src="/assets/logo.png"
              alt="FlowSense Logo"
              width={50}
              height={50}
              className="mx-2 object-contain"
            />
            <div>
              <h1 className="font-thin">FlowSense</h1>
              <h1 className="-mt-2 font-black">Solutions</h1>
            </div>
          </a>
        </Container>
        <Container className="py-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-pretty text-4xl font-medium tracking-tighter text-gray-950 sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-sm text-gray-500">
              Effective date: {effectiveDate}
            </p>
          </div>
        </Container>
      </div>

      <main className="bg-white py-16">
        <Container>
          <div className="mx-auto max-w-3xl text-gray-700 [&_a]:text-brightBlueCustom [&_a]:underline [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-gray-950 [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-gray-950 [&_li]:mb-2 [&_p]:mb-4 [&_p]:leading-relaxed [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">
            {children}
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
