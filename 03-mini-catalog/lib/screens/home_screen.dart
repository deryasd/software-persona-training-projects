// ignore: deprecated_member_use
import 'package:flutter/material.dart';

import '../widgets/banner_widget.dart';
import '../widgets/cart_icon.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Mini Catalog'),
        actions: const [CartIcon()],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Welcome to Mini Catalog',
              style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
            ),

            const SizedBox(height: 8),

            const Text(
              'Discover our latest products',
              style: TextStyle(fontSize: 15, color: Colors.grey),
            ),

            const SizedBox(height: 20),

            const BannerWidget(),

            const SizedBox(height: 24),

            const Text(
              'Categories',
              style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
            ),

            const SizedBox(height: 16),

            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: [
                  categoryItem(context, Icons.smartphone, 'iPhone'),
                  categoryItem(context, Icons.laptop_mac, 'Mac'),
                  categoryItem(context, Icons.tablet_mac, 'iPad'),
                  categoryItem(context, Icons.watch, 'Watch'),
                  categoryItem(context, Icons.headphones, 'Audio'),
                  categoryItem(context, Icons.devices_other, 'Other'),
                  categoryItem(context, Icons.apps, 'All'),
                ],
              ),
            ),

            const SizedBox(height: 32),

            SizedBox(
              width: double.infinity,
              height: 50,
              child: FilledButton(
                onPressed: () {
                  Navigator.pushNamed(context, '/products', arguments: 'All');
                },
                child: const Text('Explore Products'),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget categoryItem(BuildContext context, IconData icon, String title) {
    return Padding(
      padding: const EdgeInsets.only(right: 16),
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: () {
          Navigator.pushNamed(context, '/products', arguments: title);
        },
        child: Column(
          children: [
            CircleAvatar(
              radius: 28,
              backgroundColor: const Color(0xFFEDE7F6),
              child: Icon(icon, color: const Color(0xFF6750A4), size: 26),
            ),

            const SizedBox(height: 8),

            Text(title, style: const TextStyle(fontSize: 12)),
          ],
        ),
      ),
    );
  }
}
