class Product {
  final int id;
  final String name;
  final String tagline;
  final String description;
  final String price;
  final String currency;
  final String image;
  final Map<String, dynamic> specs;

  const Product({
    required this.id,
    required this.name,
    required this.tagline,
    required this.description,
    required this.price,
    required this.currency,
    required this.image,
    required this.specs,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['id'] as int,
      name: json['name'] as String,
      tagline: json['tagline'] as String,
      description: json['description'] as String,
      price: json['price'] as String,
      currency: json['currency'] as String,
      image: json['image'] as String,
      specs: Map<String, dynamic>.from(json['specs']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'tagline': tagline,
      'description': description,
      'price': price,
      'currency': currency,
      'image': image,
      'specs': specs,
    };
  }

  double get numericPrice {
    return double.parse(price.replaceAll(RegExp(r'[^0-9.]'), ''));
  }

  String get category {
    if (name.startsWith('iPhone')) {
      return 'iPhone';
    }

    if (name.startsWith('Mac') || name.startsWith('iMac')) {
      return 'Mac';
    }

    if (name.startsWith('iPad')) {
      return 'iPad';
    }

    if (name.startsWith('Apple Watch')) {
      return 'Watch';
    }

    if (name.startsWith('AirPods') || name.startsWith('HomePod')) {
      return 'Audio';
    }

    return 'Other';
  }
}
