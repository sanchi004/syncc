import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Header = () => {
  return (
    <>
      <nav className="fixed top-0 right-0 w-full bg-background/80 backdrop-blur-xl z-20 border-b">
        <div className="max-w-6xl mx-auto px-4 flex items-center">
          
          {/*logo*/}
          <Link href={"/"} className='flex items-center'>
            <Image
              src="/syncc.logo.png"
              alt="Syncc Logo"
              width={500}
              height={500}
              className="w-auto h-24 mix-blend-lighten"
              priority
            />
          </Link>

          {/*search and location*/}
          {/*Right side */}

        </div>

        {/*mobile search and location*/}

      </nav>
    </>
  )
}

export default Header
