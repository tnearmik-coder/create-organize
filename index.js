const fs = require('fs')
const path = require('path')
const fileTypes = ['jpg', 'mp3', 'pdf', 'txt', 'docx']
const second_command = process.argv[2]
if(second_command === 'create'){
    const dir = path.join(__dirname, 'test')
    if(!fs.existsSync(dir)){
        fs.mkdirSync(dir)
    }
    for(let i = 1; i <= 150; i++){
        const ext = fileTypes[Math.floor(Math.random()*fileTypes.length)]
        const file = path.join(dir, `${i}.${ext}`)
        fs.writeFileSync(file, `I was just created`)
    }
}else if(second_command === 'organize'){
    const test = path.join(__dirname, 'test')
    const result = path.join(__dirname, 'result')
    if(!fs.existsSync(test)){
        console.log("First run 'create'")
        process.exit(1)
    }
    if(!fs.existsSync(result)){
        fs.mkdirSync(result)
    }
    const files = fs.readdirSync(test)
    files.forEach(file => {
        const type = path.extname(file).slice(1)
        const folder = path.join(result,type)
        if(!fs.existsSync(folder)){
            fs.mkdirSync(folder)
        }
        const oldPath = path.join(test, file)
        const newPath = path.join(folder, file)
        fs.renameSync(oldPath, newPath)
    }) 
}else {
        console.log("Something went wrong")
    }