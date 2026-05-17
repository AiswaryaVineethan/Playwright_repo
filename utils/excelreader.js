const XLSX=require('xlsx')//importing the xlsx library
//import *as XLSX from 'xlsx'//This is modern method for importing
function getdata(){
    const workbook=XLSX.readFile('test-data/TestData.xlsx')
    const sheet=workbook.Sheets['LoginPage']
    const data=XLSX.utils.sheet_to_json(sheet)//converts excel to java script format
    return data
}
module.exports={getdata}//this function will be available in other files