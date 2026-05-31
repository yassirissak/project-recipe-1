import os
from app import app
from models import db, User, Recipe, Tag, Review, Favorite
from flask_bcrypt import Bcrypt

bcrypt = Bcrypt()

os.makedirs('instance', exist_ok=True)

with app.app_context():
    db.drop_all()
    db.create_all()

    pw = bcrypt.generate_password_hash('password123').decode('utf-8')
    alice = User(username='alice', email='alice@example.com', password_hash=pw)
    bob = User(username='bob', email='bob@example.com', password_hash=pw)
    db.session.add_all([alice, bob])
    db.session.commit()

    vegetarian = Tag(name='vegetarian')
    italian = Tag(name='italian')
    quick = Tag(name='quick')
    healthy = Tag(name='healthy')
    db.session.add_all([vegetarian, italian, quick, healthy])
    db.session.commit()

    r1 = Recipe(
        title='Spaghetti Carbonara',
        description='Classic creamy Italian pasta — ready in 20 minutes.',
        ingredients='400g spaghetti\n4 eggs\n200g pancetta\n100g parmesan\nBlack pepper\nSalt',
        instructions='1. Boil pasta until al dente.\n2. Fry pancetta until crispy.\n3. Whisk eggs with parmesan and pepper.\n4. Drain pasta, remove from heat, toss with pancetta and egg mixture.',
        image_url='https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
        user_id=alice.id
    )
    r1.tags = [italian, quick]

    r2 = Recipe(
        title='Margherita Pizza',
        description='Simple classic pizza with fresh tomato, mozzarella and basil.',
        ingredients='Pizza dough\n200g tomato sauce\n250g mozzarella\nFresh basil\nOlive oil',
        instructions='1. Preheat oven to 250C.\n2. Roll dough and spread sauce.\n3. Add mozzarella.\n4. Bake 10 minutes.\n5. Top with fresh basil and drizzle olive oil.',
        image_url='https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800',
        user_id=alice.id
    )
    r2.tags = [italian, vegetarian]

    r3 = Recipe(
        title='Avocado Toast',
        description='Quick healthy breakfast ready in 5 minutes.',
        ingredients='2 slices sourdough\n1 ripe avocado\nLemon juice\nSalt\nRed pepper flakes',
        instructions='1. Toast the bread.\n2. Mash avocado with lemon and salt.\n3. Spread on toast.\n4. Sprinkle red pepper flakes.',
        image_url='https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=800',
        user_id=bob.id
    )
    r3.tags = [vegetarian, quick, healthy]

    db.session.add_all([r1, r2, r3])
    db.session.commit()

    rev1 = Review(rating=5, comment='Best carbonara I have ever made!', user_id=bob.id, recipe_id=r1.id)
    rev2 = Review(rating=4, comment='Simple and delicious.', user_id=alice.id, recipe_id=r3.id)
    db.session.add_all([rev1, rev2])

    fav1 = Favorite(user_id=bob.id, recipe_id=r1.id)
    fav2 = Favorite(user_id=alice.id, recipe_id=r3.id)
    db.session.add_all([fav1, fav2])
    db.session.commit()

    print('Done! Seeded 2 users, 3 recipes, 4 tags, 2 reviews, 2 favorites.')
    print('Login: alice@example.com / password123')
