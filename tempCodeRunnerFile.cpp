#include<iostream>
using namespace std;

// Base Class
class Shape {
private:
    float length, breadth;  // private members → hidden from outside
public:
    void setDimensions(float l, float b) {
        length = l;
        breadth = b;
    }

    float getLength() {
        return length;
    }

    float getBreadth() {
        return breadth;
    }

    void showDimensions() {
        cout << "Length = " << length << ", Breadth = " << breadth << endl;
    }
};

// Derived Class
class Rectangle : public Shape {
public:
    void area() {
        cout << "Area of Rectangle = " << getLength() * getBreadth() << endl;
    }
    void perimeter() {
        cout << "Perimeter of Rectangle = " << 2 * (getLength() + getBreadth()) << endl;
    }
};

// Main Function
int main() {
    Rectangle r;
    float l, b;

    cout << "Enter length and breadth: ";
    cin >> l >> b;

    r.setDimensions(l, b);   // set dimensions (abstraction)
    r.showDimensions();      // show dimensions
    r.area();                // calculate area
    r.perimeter();           // calculate perimeter

    return 0;
}
