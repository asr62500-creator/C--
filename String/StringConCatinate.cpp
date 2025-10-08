// #include<iostream>
// #include<string.h>
// using namespace std;
// string Xstrcon(string str1, string str2){
//    return str1+str2;
// }

// int main ( ) {
//     string str1="Amit ",str2="Singh";
//     string x=Xstrcon(str1,str2);
//     cout<<x<<endl;
// return 0;
// }
#include<iostream>
using namespace std;
char XstrConxatinate(char str1[], char str2[]){
    int i=0,j=0,k=0;char str3[200];
    while(str1[i]!='\0'){
        str3[k]=str1[i];
        i++;
        k++;
    }
    while(str2[j]!='\0'){
        str3[k]=str2[j];
        j++;
        k++;
    }
    str3[k]='\0';
    return str3[i];
}

int main ( ) {
char str1[100],str2[100];
    cout << "Enter string 1 : ";
    cin.getline(str1, 100);
    cout << "Enter string 2 : ";
    cin.getline(str2,100);
    char x=XstrConxatinate(str1,str2);
    cout << "Concatinate string: " << x;
return 0;
}