
const Puspa = ({title, categ, cont}) => {
  return (
    <div className="items-center w-[80%] mt-[50px]">
      <div className="flex flex-col gap-[20px] w-[70%] items-center justify-center">
        <div className="flex justify-between w-[100%] items-center">
          <h3 className="font-mono font-bold text-[32px]" style={{letterSpacing:'0%'}}>{title}</h3>
          <input type="text" placeholder="Search menu" className="px-[24px] py-[14px] text-[16px] bg-white items-start w-[300px]"/>
        </div>
        <div className="flex items-center gap-[20px] w-[100%]">
          {
            categ.map((cat,index) => {
              return <button key={index} className="bg-white py-[8px] px-[16px] items-start flex cursor-pointer flex-row rounded-[5px] font-mono font-semibold">{cat}</button>
            })
          }
        </div>
        <div className="flex flex-wrap items-center justify-center gap-[20px] w-[110%]">
          {
            cont.map((cart,index) => {
              return <div key={index} className=" flex flex-col items-start gap-[10px] bg-white rounded-[14px] py-[20px] px-[20px]">
                <img src={cart.img} className="rounded-[10px] w-[220px] h-[150px]" alt="" />
                <h3 className="font-mono font-semibold text-[16px]">{cart.title}</h3>
                <p>{cart.prise}</p>
              </div>
            })
          }
        </div>
      </div>
    </div>
  )
}

export default Puspa
