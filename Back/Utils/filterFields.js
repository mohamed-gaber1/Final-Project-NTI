const filterFields=(fields,excludedData=[])=>{
    const excludedDataForAllEntity=['isDeleted',"__v"]
    const blackList = [
        ...excludedDataForAllEntity,...excludedData
    ]
    if(!fields) 
        return ""
    return fields.split(",").filter(f=>!blackList.includes(f)).join(" ")

}
module.exports=filterFields