const path=require("path")

let basename=path.basename("C:/Users/joyas/OneDrive/Pictures/me/DSC_0191.JPG")
console.log(basename)

let directoryname=path.dirname("C:/Users/joyas/OneDrive/Pictures/me/DSC_0191.JPG")
console.log(directoryname)

let extension=path.extname("C:/Users/joyas/OneDrive/Pictures/me/DSC_0191.JPG")
console.log(extension)

let joined=path.join("C:/Users/joyas/OneDrive/Pictures/me/DSC_0191.JPG")
console.log(joined)

let resolve=path.resolve("working folder")
console.log(resolve)

let absolute=path.isAbsolute("C:/Users/joyas/OneDrive/Pictures/me/DSC_0191.JPG")
console.log(absolute)

let parse=path.parse("C:/Users/joyas/OneDrive/Pictures/me/DSC_0191.JPG")
console.log(parse)

let normalise=path.normalize("C:/Users//joyas/OneDrive/Pictures/../me/DSC_0191.JPG")
console.log(normalise)
