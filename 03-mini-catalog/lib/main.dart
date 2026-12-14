// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import 'screens/home_screen.dart';
import 'screens/products_screen.dart';
import 'screens/product_detail_screen.dart';
import 'screens/cart_screen.dart';
import 'models/product.dart';
import 'theme/app_theme.dart';

void main() {
  runApp(const MiniCatalogApp());
}

class MiniCatalogApp extends StatelessWidget {
  const MiniCatalogApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Mini Catalog',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,

      locale: const Locale('en', 'US'),

      localizationsDelegates: const [
        DefaultMaterialLocalizations.delegate,
        DefaultWidgetsLocalizations.delegate,
      ],

      supportedLocales: const [
        Locale('en', 'US'),
      ],

      initialRoute: '/',

      routes: {
        '/': (context) => const HomeScreen(),
        '/cart': (context) => const CartScreen(),
      },

      onGenerateRoute: (settings) {
        if (settings.name == '/products') {
          final category = settings.arguments is String
              ? settings.arguments as String
              : 'All';

          return MaterialPageRoute(
            settings: settings,
            builder: (context) => ProductsScreen(
              initialCategory: category,
            ),
          );
        }

        if (settings.name == '/product-detail') {
          final product = settings.arguments;

          if (product is Product) {
            return MaterialPageRoute(
              settings: settings,
              builder: (context) => ProductDetailScreen(
                product: product,
              ),
            );
          }
        }

        return null;
      },
    );
  }
}