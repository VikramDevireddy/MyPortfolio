"use client"

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <button
              onClick={() => scrollToSection("#hero")}
              className="text-xl font-bold tracking-tighter hover:text-primary transition-colors"
            >
              Portfolio
            </button>
            <p className="text-sm text-muted-foreground mt-1">
              &copy; {new Date().getFullYear()} Vikram. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
