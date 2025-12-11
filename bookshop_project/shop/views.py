from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from .models import Product, Customer, Order, OrderItem, Activity
from django.contrib.auth.forms import PasswordChangeForm
from django.contrib.auth import update_session_auth_hash
from django.contrib import messages
from django.contrib.auth import logout

# Change password admin
@login_required
def change_password(request):
    if request.method == 'POST':
        form = PasswordChangeForm(request.user, request.POST)
        if form.is_valid():
            user = form.save()
            update_session_auth_hash(request, user)  # garde la session active
            messages.success(request, "Password changed successfully ✅")
            return redirect('admin_dashboard')
    else:
        form = PasswordChangeForm(request.user)
    return render(request, 'shop/change-password.html', {'form': form})

# Dashboard admin
@login_required
def admin_dashboard(request):
    total_products = Product.objects.count()
    available_products = Product.objects.filter(stock__gt=0).count()
    hidden_products = Product.objects.filter(stock=0).count()
    total_orders = Order.objects.count()
    total_customers = Customer.objects.count()
    total_revenue = sum([order_item.subtotal for order_item in OrderItem.objects.all()])

    recent_activities = Activity.objects.order_by('-activity_time')[:5]

    context = {
        'total_products': total_products,
        'available_products': available_products,
        'hidden_products': hidden_products,
        'total_orders': total_orders,
        'total_customers': total_customers,
        'total_revenue': total_revenue,
        'recent_activities': recent_activities,
    }
    return render(request, 'shop/admin_dashboard.html', context)

# Admin logout
@login_required
def logout_view(request):
    logout(request)
    return redirect('login')  # remplace par ton url de connexion

# Liste des produits
@login_required
def gestion_produits(request):
    products = Product.objects.all()
    return render(request, 'shop/gestion-produits.html', {'products': products})


# Détails d'une commande
@login_required
def view_orders(request):
    orders = Order.objects.all().order_by('-order_date')
    return render(request, 'shop/view-orders.html', {'orders': orders})


# Admin profile
@login_required
def admin_profile(request):
    admin_user = request.user
    return render(request, 'shop/admin-profile.html', {'admin_user': admin_user})
