#include<iostream>
#include<cmath>
using namespace std;

int main() {
    
    for (int num = 100; num <= 10000; num++) {
        int temp = num;
        int sum = 0;
        int digits = 0;

        // Step 1: Count number of digits
        while (temp != 0) {
            temp = temp / 10;
            digits++;
        }

        // Step 2: Reset temp to original number
        temp = num;

        // Step 3: Calculate sum of digits raised to the power of total digits
        while (temp != 0) {
            int r = temp % 10;                 // extract last digit
            sum += ceil(pow(r, digits));       // add r^digits to sum
            temp /= 10;                        // remove last digit
        }

        // Step 4: Compare sum with original number
        if (num == sum)
            cout << num << endl;                // print Armstrong number
    }

    return 0;
}
