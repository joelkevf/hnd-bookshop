from django.urls import path
from . import views

urlpatterns = [
    # Tableau de bord admin
    path('admin/dashboard/', views.admin_dashboard, name='admin_dashboard'),

    # Produits
    path('admin/produits/', views.gestion_produits, name='gestion_produits'),

    # Commandes
    path('admin/orders/', views.view_orders, name='view_orders'),

    # Profil admin
    path('admin/profile/', views.admin_profile, name='admin_profile'),

    # Changer mot de passe
    path('admin/change-password/', views.change_password, name='change_password'),

    # Déconnexion
    path('admin/logout/', views.logout_view, name='logout_view'),
]
