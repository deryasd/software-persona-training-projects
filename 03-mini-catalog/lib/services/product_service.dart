import 'dart:convert';

import 'package:flutter/services.dart';

import '../models/product.dart';

class ProductService {
  Future<List<Product>> getProducts() async {
    final String response = await rootBundle.loadString(
      'assets/data/products.json',
    );

    final Map<String, dynamic> jsonData = jsonDecode(response);

    final List<dynamic> products = jsonData['data'];

    return products
        .map((item) => Product.fromJson(item as Map<String, dynamic>))
        .toList();
  }
}
