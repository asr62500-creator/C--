#include<iostream>
using namespace std;

int Xstrcompare(char str1[], char str2[]){
    int i=0;
    while (str1[i]!='\0' || str2[i]!='\0'){
           if(str1[i]!=str2[i]){
        return str1[i]-str2[i];
    }
    i++;
    }
    return str1[i]-str2[i];
    
}
int main ( ) {
 char str1[20],str2[20];
 int d;

 cout<<"Enter the string 1 :";
 cin.getline(str1,20);
 cout<<"Enter the string 2 :";
 cin.getline(str2,20);

 d=Xstrcompare(str1,str2);

 if (d==0){
    cout<< "Are similar";
 }else {
        cout<< "Are not similar";

 }
return 0;
}