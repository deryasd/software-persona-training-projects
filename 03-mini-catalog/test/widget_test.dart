// ignore: deprecated_member_use
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mini_catalog/main.dart';

void main() {
  testWidgets('Mini Catalog home screen test',
      (WidgetTester tester) async {
    await tester.pumpWidget(const MiniCatalogApp());

    expect(find.text('Mini Catalog'), findsOneWidget);

    expect(
      find.text('Welcome to Mini Catalog'),
      findsOneWidget,
    );

    expect(
      find.byIcon(Icons.shopping_cart_outlined),
      findsOneWidget,
    );
  });
}