class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations: string[]): number {
        const record = new Array() as number[];
        let sum = 0;

        for(let op of operations){
            if(op === "+"){
                const num1 = record.pop();
                const num2 = record.pop();
                sum += (num1 + num2);
                record.push(num2);
                record.push(num1);
                record.push(num1 + num2);
            }else if(op === "D"){
                const num = record.pop();
                sum += (num * 2);
                record.push(num);
                record.push(num * 2);
            }else if(op === "C"){
                const c = record.pop();
                sum -= c;
            }else{
                const num = Number(op)
                record.push(num);
                sum += num;
            }

            console.log({record, sum});
        }

        return sum;
    }
}
