let light = document.getElementById("light")
let dark = document.getElementById("dark")
let titleHeading = document.getElementById("titleHeading")
let infoCard = document.getElementById("infoCard")
let infoHeading = document.getElementById("infoHeading")
let infoSubHeading = document.getElementById("infoSubHeading")
let showOrhideTitle = document.getElementById("showOrhideTitle")
let hide = document.getElementById("hide")
let show = document.getElementById("show")


let activeclass = "py-2 px-4 bg-[#E74E21] font-regular text-[14px] text-[#FFFFFF] rounded-full"
let normalclass = "py-2 px-4 font-regular text-[14px] text-[#777184]"

hide.addEventListener("click", ()=>{
    showOrhideTitle.style.display = "none"
})   
show.addEventListener("click", ()=>{
    showOrhideTitle.style.display = ""
})   



light.addEventListener("click", ()=>{
    light.className = activeclass
    dark.className = normalclass
    titleHeading.className = "font-bold text-[40px] text-[#252136]"
    infoCard.className = "p-9 bg-white rounded-3xl border-2 border-[#EAE6F1]"
    infoHeading.className = "font-semibold text-[24px] text-[#252136]"
    infoSubHeading.className = "font-normal text-[16px] text-[#756C82]"

    namtaLabel.className = "font-semibold text-[16px] text-[#252136] pt-10"
    namtaInput.className = "pl-3.5 py-3.5 bg-[#FCFBFE] border border-[#E4DFEE] rounded-2xl focus:outline-none focus:ring ring-[#E74E21] w-73 placeholder:text-[#756C82] text-[#252136]"

    ageLabel.className = "font-semibold text-[16px] text-[#252136] pt-10"
    ageInput.className = "pl-3.5 py-3.5 bg-[#FCFBFE] border border-[#E4DFEE] rounded-2xl focus:outline-none focus:ring ring-[#E74E21] w-73 placeholder:text-[#756C82] text-[#252136]"

    areaLabel.className = "font-semibold text-[16px] text-[#252136] pt-10"
    areaInput.className = "pl-3.5 py-3.5 bg-[#FCFBFE] border border-[#E4DFEE] rounded-2xl focus:outline-none focus:ring ring-[#E74E21] w-73 placeholder:text-[#756C82] text-[#252136]"

    salaryLabel.className = "font-semibold text-[16px] text-[#252136] pt-10"
    salaryInput.className = "pl-3.5 py-3.5 bg-[#FCFBFE] border border-[#E4DFEE] rounded-2xl focus:outline-none focus:ring ring-[#E74E21] w-73 placeholder:text-[#756C82] text-[#252136]"

    document.body.className = "bg-[#F6F5FA]"
})

dark.addEventListener("click", ()=>{
    dark.className = activeclass
    light.className = normalclass
    titleHeading.className = "font-bold text-[40px] text-[#FFFFFF]"
    infoCard.className = "p-9 bg-[#1B1B1B] rounded-3xl border-2 border-[#2D2D2D]"
    infoHeading.className = "font-semibold text-[24px] text-[#FFFFFF]"
    infoSubHeading.className = "font-normal text-[16px] text-[#756C82]"

    namtaLabel.className = "font-semibold text-[16px] text-[#FFFFFF] pt-10"
    namtaInput.className = "pl-3.5 py-3.5 bg-[#000000] border border-[#2D2D2D] rounded-2xl focus:outline-none focus:ring ring-[#E74E21] w-73 placeholder:text-[#756C82] text-[#FFFFFF]"

    ageLabel.className = "font-semibold text-[16px] text-[#FFFFFF] pt-10"
    ageInput.className = "pl-3.5 py-3.5 bg-[#000000] border border-[#2D2D2D] rounded-2xl focus:outline-none focus:ring ring-[#E74E21] w-73 placeholder:text-[#756C82] text-[#FFFFFF]"

    areaLabel.className = "font-semibold text-[16px] text-[#FFFFFF] pt-10"
    areaInput.className = "pl-3.5 py-3.5 bg-[#000000] border border-[#2D2D2D] rounded-2xl focus:outline-none focus:ring ring-[#E74E21] w-73 placeholder:text-[#756C82] text-[#FFFFFF]"

    salaryLabel.className = "font-semibold text-[16px] text-[#FFFFFF] pt-10"
    salaryInput.className = "pl-3.5 py-3.5 bg-[#000000] border border-[#2D2D2D] rounded-2xl focus:outline-none focus:ring ring-[#E74E21] w-73 placeholder:text-[#756C82] text-[#FFFFFF]"

    document.body.className = "bg-[#000000]"
})


let title = document.getElementById("title")



let namtaLabel = document.getElementById("namtaLabel")
let namtaInput = document.getElementById("namtaInput")
let namtaBtn = document.getElementById("namtaBtn")
let namtaResult = document.getElementById("namtaResult")


namtaBtn.addEventListener("click", ()=>{
    let num = namtaInput.value
    namtaResult.className = "p-3 bg-[#FFE8E1] rounded-sm font-semibold text-[16px] text-[#E74E21] w-fit"
    for (let i =1; i<=10; i++){
    let finalResult = `${num} X ${i} = ${num*i} <br>`;
    namtaResult.innerHTML += finalResult;
    }
})


let ageLabel = document.getElementById("ageLabel")
let ageInput = document.getElementById("ageInput")
let ageBtn = document.getElementById("ageBtn")
let ageResult = document.getElementById("ageResult")

ageBtn.addEventListener("click", ()=>{
    if (ageInput.value>=18) {
        ageResult.className = "p-3 bg-[#FFE8E1] rounded-sm font-semibold text-[16px] text-[#E74E21] w-fit"
        ageResult.innerText = "Green signal! Start looking for a wedding planner.🥳"      
    } else {
        ageResult.className = "p-3 bg-[#FFE8E1] rounded-sm font-semibold text-[16px] text-[#E74E21] w-fit"
        ageResult.innerText = "Hold on, kid! Finish your homework first.😴"
    }
})


let areaLabel = document.getElementById("areaLabel")
let areaInput = document.getElementById("areaInput")
let areaBtn = document.getElementById("areaBtn")
let areaResult = document.getElementById("areaResult")


areaBtn.addEventListener("click", ()=>{
    if (areaInput.value.toLowerCase() === "chittagong") {   
        areaResult.className = "p-3 bg-[#FFE8E1] rounded-sm font-semibold text-[16px] text-[#E74E21] w-fit"
        areaResult.innerText = "Aha! True Chatgaiya detected. Welcome, bro!🙌"   
    } else {
        areaResult.className = "p-3 bg-[#FFE8E1] rounded-sm font-semibold text-[16px] text-[#E74E21] w-fit"
        areaResult.innerText = "Sorry! Only Chatgaiya VIPs allowed here.😞" 
    }
})

let salaryLabel = document.getElementById("salaryLabel")
let salaryInput = document.getElementById("salaryInput")
let salaryBtn = document.getElementById("salaryBtn")
let salaryResult = document.getElementById("salaryResult")

salaryBtn.addEventListener ("click", ()=>{
    if (salaryInput.value>=200000) {
        salaryResult.className = "p-3 bg-[#FFE8E1] rounded-sm font-semibold text-[16px] text-[#E74E21] w-fit"
        salaryResult.innerText = "Rich alert! Can I borrow some money?🤑" 
    } else {
        salaryResult.className = "p-3 bg-[#FFE8E1] rounded-sm font-semibold text-[16px] text-[#E74E21] w-fit"
        salaryResult.innerText = "Error 404: Rich person not found." 
}})
