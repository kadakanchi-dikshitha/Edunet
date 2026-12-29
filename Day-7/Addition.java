import java.util.Scanner;

public class Addition{
    public static void main(String[]args){
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter num1:");
         double a=sc.nextDouble();
        System.out.println("Enter num2:");
         double b=sc.nextDouble();
         double c =a+b;
        System.out.println("Addition is:" +c);
        sc.close();
    }
}                                                                     
    
