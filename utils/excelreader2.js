const XLSX=require('xlsx')//importing the xlsx library
function getCellData(row,column){
        const workbook=XLSX.readFile('test-data/TestData.xlsx')
        const sheet=workbook.Sheets['LoginPage']
        const cellValue=XLSX.utils.encode_cell({
            r:row-1,//0 based indexing in javascript and in xl 1 based indexing
            c:column-1
        })

        const cell=sheet[cellValue]
        return cell?cell.v:undefined//ternary operator(like if else)
}
module.exports={getCellData}