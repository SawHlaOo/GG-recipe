class Product:
    def __init__(self, price):
        self.__price = price

    # Getter
    def get_price(self):
        return self.__price

    # Setter
    def set_price(self, new_price):
        if new_price > 0:
            self.__price = new_price
        else:
            print("Invalid price")


product = Product(-1000)

# Using getter
print(product.get_price())

# Using setter
product.set_price(12500)

print(product.get_price())