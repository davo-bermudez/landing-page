import logo from './images/Logo minimalista en gradiente azul.png'

function App() {
  return (
    <section className="flex flex-col bg-radial-[at_50%_50%] from-white to-zinc-950 to-50% p-8 md:bg-black ">
      <header className="flex gap-4 flex-row justify-between items-center pb-6">
        <div className='flex flex-row items-center sm:flex-col lg:flex-row'>
          <img src={logo} alt="" className='h-20 w-30 rounded-full'/>
          <h1 className="text-3xl font-bold text-white">Agent AI</h1>
        </div>
        <div className="hidden flex gap-4 bg-mist-300/10 px-4 py-2 rounded-full h-10 sm:flex lg:flex">
          <p className="font-medium text-white hover:bg-sky-400">home</p>
          <p className="font-medium text-white hover:bg-sky-400">services</p>
          <p className="font-medium text-white hover:bg-sky-400">works</p>
          <p className="font-medium text-white hover:bg-sky-400">about</p>
          <p className="font-medium text-white hover:bg-sky-400">contact</p>
        </div>
        <div>
          <button className="bg-sky-500 text-white px-4 py-2 rounded-full sm:hidden lg:block transition delay-50 duration-100 ease-in-out hover:scale-110 hover:shadow-lg hover:shadow-sky-400/50">Menu</button>  
        </div>
      </header>
      <div className="flex flex-row justify-between pb-10">
        <button className="bg-sky-500 text-white px-4 py-2 rounded-full h-10 hover:bg-sky-600 transition delay-50 duration-100 ease-in-out hover:scale-110 hover:shadow-lg hover:shadow-sky-400/50 ">AI driven agency</button>
          <div>
            <div className="flex flex-col items-center">
              <p className="text-sky-500 pl-8">BRANDING</p>
              <p className="text-white">ART DIRECTION</p>
              <p className="text-sky-500 pl-12">MOTION</p>
            </div>
          </div>

      </div>

      <section className="flex flex-col justify-center sm:items-center gap-10 lg:flex-row lg:justify-between lg:items-start lg:">

        <div id="section1" className="flex flex-col gap-4">

          <div className='flex flex-col items-start sm:items-center lg:items-start'>
            <h1 className="text-8xl font-bold text-white">Your AI</h1>
            <h1 className="text-8xl font-bold text-white">Sprint Team</h1>
            <h1 className="text-8xl font-bold text-white">On Demand</h1>
            <p className="text-white p-4 w-120">From discovery to deployment, we deploy AI solutions that drive growth and innovation.</p>
          </div>


          <div id="buttons" className="flex gap-4 pl-15 lg:pl-0 items-center">
            <button className="bg-mist-500/80 text-gray-700 px-4 py-2 rounded-full h-10 w-45 text-white hover:bg-gray-800 transition delay-50 duration-100 ease-in-out  hover:-translate-y-1 hover:scale-110 hover:text-sky-300 hover:shadow-lg hover:shadow-sky-400/50">explore our services</button>
            <button className="bg-sky-500 text-white px-4 py-2 rounded-full h-10 w-45 hover:bg-sky-600 transition delay-50 duration-100 ease-in-out hover:scale-110 hover:shadow-lg hover:shadow-sky-400/50">view pricing plans</button>
          </div>

          <div id="stats" className="grid grid-cols-2 gap-3 h-60 w-90 pl-10 sm:w-125 sm:pl-0 sm:grid-cols-3 lg:grid-cols-3 lg:w-125 lg:pl-0">
            <div className="flex flex-col h-30 bg-mist-400/20 w-40 text-white rounded-xl p-2 border-solid border-1 border-sky-300/50 transition delay-50 duration-100 ease-in-out  hover:-translate-y-1 hover:scale-110 hover:text-sky-300 hover:shadow-lg hover:shadow-sky-400/50 ">
              <p className=" pb-10 text-[12px] font-bold ">Happy Customers</p>
              <div>
                <h1 className="font-bold text-3xl ">3M+</h1>
                <img src="" alt=""/>
              </div>
            </div>

            <div className="flex flex-col h-30 bg-mist-400/20 w-40 rounded-xl p-2 border-solid border-1 border-sky-300/50 transition delay-50 duration-100 ease-in-out text-white hover:-translate-y-1 hover:scale-110 hover:-translate-y-0.5 hover:text-sky-300 hover:shadow-lg hover:shadow-sky-400/50 ">
              <p className=" pb-10 text-[12px] font-bold">Improvement rate</p>
              <div>
                <h1 className=" font-bold text-3xl">95%</h1>
                <p className=""></p>
              </div>

            </div>
            <div className="flex flex-col h-30 bg-mist-400/20 w-40 rounded-xl p-2 border-solid border-1 border-sky-300/50 transition delay-50 duration-100 ease-in-out text-white hover:-translate-y-1 hover:scale-110 hover:-translate-y-0.5 hover:text-sky-300 hover:shadow-lg hover:shadow-sky-400/50">
              <p className=" pb-10 text-[12px] font-bold">Client retention</p>
              <div>
                <h1 className="font-bold text-3xl">88%</h1>
                <p className=""></p>
              </div>
            </div>
          </div>
        </div>
        <div id="section 2">
          <div id="big"></div>
          <div id="little">
            <div id="cont1">
              <div>
                <i></i>
              </div>
            </div>
            <div id="cont2">
              <p></p>
              <div>
                <i></i>
              </div>
            </div>
            <div id="cont3">
              <div>
                <i></i>
              </div>
            </div>
          </div>

        </div>
        <div id="section 3" className="flex flex-row gap-4 justify-center items-center lg:flex-col">
          <div id="cont1" className="flex flex-col h-65 w-60 bg-mist-400/20 rounded-xl p-2 border-solid border-1 border-sky-300/50 p-4 transition delay-50 duration-100 ease-in-out text-white hover:-translate-y-1 hover:scale-110 hover:text-sky-300 hover:shadow-lg hover:shadow-sky-400/50">
          <div className="flex flex-col gap-30">
            <div className="flex justify-between">
              <div className="border-solid border-1 border-white hover:border-sky-400 p-1 border-t-0 border-l-0 border-r-0 border-b-4 ">
                <h2 className="">Agent AI</h2>
              </div>
              <h2 className="">01/04</h2>
            </div>
            <div>
              <h1 className=" text-4xl ">230+</h1>
              <p className="text-gray-300/80 text-[10px] w-40">Projects successfully launched worldwide</p>
            </div>
          </div>
          </div>

          <div id="cont2" className="flex flex-col h-50 w-60 bg-mist-400/20 rounded-xl p-2 border-solid border-1 border-sky-300/50 p-4 transition delay-50 duration-100 ease-in-out text-white hover:-translate-y-1 hover:scale-110 hover:text-sky-300 hover:shadow-lg hover:shadow-sky-400/50">
            <div>
              <h1 className="text-4xl ">400+</h1>
              <p className="text-gray-300/80 text-[10px] w-40">Trusted partners</p>
            </div>

            <div className="flex h-30">
              <img src="" alt="" />
              <img src="" alt="" />
              <img src="" alt="" />
              <img src="" alt="" />
              <img src="" alt="" />
              <img src="" alt="" />
            </div>

            <div className="flex justify-center">
              <button className="bg-sky-500 hover:bg-sky-600 text-white font-bold p-1 px-4 rounded-full transition delay-50 duration-100 ease-in-out hover:scale-110 hover:shadow-lg hover:shadow-sky-400/50">
                book a call
              </button>
            </div>

          </div>
        </div>
      
      </section>
      
    </section>

  )
}

export default App