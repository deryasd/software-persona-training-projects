import 'package:flutter/foundation.dart';

import '../models/product.dart';
import '../models/cart_item.dart';

class CartService extends ChangeNotifier {
  static final CartService instance = CartService._();

  CartService._();

  final List<CartItem> _items = [];

  List<CartItem> get items => List.unmodifiable(_items);

  int get totalQuantity {
    return _items.fold(0, (total, item) => total + item.quantity);
  }

  double get totalPrice {
    return _items.fold(0.0, (total, item) => total + item.totalPrice);
  }

  void addProduct(Product product) {
    final index = _items.indexWhere((item) => item.product.id == product.id);

    if (index >= 0) {
      _items[index].quantity++;
    } else {
      _items.add(CartItem(product: product));
    }

    notifyListeners();
  }

  void removeProduct(int productId) {
    _items.removeWhere((item) => item.product.id == productId);

    notifyListeners();
  }

  void increaseQuantity(int productId) {
    final item = _items.firstWhere((item) => item.product.id == productId);

    item.quantity++;
    notifyListeners();
  }

  void decreaseQuantity(int productId) {
    final item = _items.firstWhere((item) => item.product.id == productId);

    if (item.quantity > 1) {
      item.quantity--;
    } else {
      _items.remove(item);
    }

    notifyListeners();
  }

  void clearCart() {
    _items.clear();
    notifyListeners();
  }
}
