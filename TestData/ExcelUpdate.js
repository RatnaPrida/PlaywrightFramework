import XLSX from 'xlsx'
 
//File Path
const filePath = "C:/Prida/Excel_Read_Test.xlsx"

//To read the file
const workBook = XLSX.readFile(filePath)
 
//To get sheets
const sheetName = workBook.SheetNames[0]
const workSheet = workBook.Sheets[sheetName]
 
//Convert the Sheet to JSON
const jsonData = XLSX.utils.sheet_to_json(workSheet)
console.log("Before Update : ",jsonData)
 
//Update the value
jsonData[0].username = "Vishnu"      // VERIFY: row index and name
jsonData[0].password = "Vishnu@123"  // VERIFY: row index and password
 
//Add the New Data in Excel
jsonData.push({
    username : "Kala" ,              // VERIFY
    password : "Kala@123"            // VERIFY
})
console.log("After Update : ",jsonData)
 
//Convert JSON to Sheet
const updatedWorkSheet = XLSX.utils.json_to_sheet(jsonData)
 
//Replace the old sheet with updated sheet
workBook.Sheets[sheetName] = updatedWorkSheet
 
//Save the updated workbook
XLSX.writeFile(workBook , filePath)
console.log("Updated....")           // VERIFY: message text