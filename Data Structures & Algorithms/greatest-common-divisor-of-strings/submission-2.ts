class Solution {
    /**
     * @param {string} str1
     * @param {string} str2
     * @return {string}
     */
    gcdOfStrings(str1: string, str2: string): string {
        if(str1 === str2) return str2;
        let tempStr2 = str2;

        while(tempStr2.length > 0){
            let count = 0;
            let tempStr = str1;
            while(tempStr.includes(tempStr2)){
                count++;
                if(count > 1){
                    if(str1.length % tempStr2.length !== 0) break;
                    else{
                        let num = str1.length / tempStr2.length;
                        let checkStr = '';
                        while(num > 0) {
                            checkStr += tempStr2;
                            num--;
                        }
                        if(checkStr === str1){
                            return tempStr2;
                        }else{
                            break;
                        }
                    }
                }
                tempStr = tempStr.replace(tempStr2, "");
            }
            tempStr2 = tempStr2.slice(0, -1);
        }

        return "";
    }
}
