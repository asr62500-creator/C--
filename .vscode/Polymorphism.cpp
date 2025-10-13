#include<iostream>
using namespace std;

class sum1{
    int j,k,l;
    public: 
    void sum (int x, int y){
        cout<<"Sum = "<< x+y;
    }
    void sum(int x, int y, int z){
        cout<<"Sum = "<<x+y+z;
    }

};
int main ( ) {
    sum1 O1,O2;
    int x,y,z;

    cout<<"Enter two no.s : ";
    cin>>x>>y;

    O1.sum(x,y);

    cin>>z;
    
    O1.sum(x,y,z);

return 0;
}