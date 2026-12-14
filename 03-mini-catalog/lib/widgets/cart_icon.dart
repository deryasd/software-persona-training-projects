// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import '../services/cart_service.dart';

class CartIcon extends StatelessWidget {
  const CartIcon({super.key});

  @override
  Widget build(BuildContext context) {
    final cart = CartService.instance;

    return ListenableBuilder(
      listenable: cart,
      builder: (context, child) {
        return IconButton(
          onPressed: () {
            Navigator.pushNamed(context, '/cart');
          },
          icon: Badge(
            isLabelVisible: cart.totalQuantity > 0,
            label: Text('${cart.totalQuantity}'),
            backgroundColor: const Color(0xFF6750A4),
            child: const Icon(Icons.shopping_cart_outlined),
          ),
        );
      },
    );
  }
}
